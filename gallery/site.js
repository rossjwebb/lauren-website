'use strict';

// Plain links still open the original images if JavaScript is unavailable.
const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const canonical = find('link[rel="canonical"]').href;
const params = new URLSearchParams(location.search);
const tracked = location.hostname === 'www.laurensuper.com' || location.hostname === 'laurensuper.com';
function track(name, id) {
  if (!tracked) return;
  const event = {name, data: {work: id || 'general'}};
  if (window.va) window.va('event', event);
  else (window.vaq ||= []).push(['event', event]);
}
const slug = location.pathname.split('/')[2];
if (find('.work')) track('work_view', slug);
if (find('.index')) track('gallery_open', location.pathname.split('/')[1]);

async function copy(value, status, message) {
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = message;
  } catch {
    status.textContent = 'Select and copy the text below.';
    const selected = document.createElement('textarea');
    selected.readOnly = true;
    selected.value = value;
    selected.setAttribute('aria-label','Text to copy');
    status.append(selected);
    selected.focus();
    selected.select();
  }
}

const share = find('[data-share]');
if (share) {
  share.hidden = false;
  share.addEventListener('click', () => {
    // Before launch, links shared from a preview should stay on that preview.
    const address = tracked ? canonical : location.origin + location.pathname;
    copy(address, find('.share-status'), 'Link copied.');
  });
}

function setupViewer() {
  const overlay = find('.zoom');
  const full = find('.enlarge');
  const image = full.querySelector('.art');
  const controls = all('[data-view]');
  const photo = find('.zoom-photo');
  const zoomButton = find('[data-zoom]');
  const original = {href:full.href, alt:image.alt};
  const notice = find('.viewer-status');
  const modelButton = find('[data-model]');
  const stage = find('.stage');
  let index = 0;
  let viewer;
  let timer;

  function showPhoto() {
    clearTimeout(timer);
    if (viewer) { viewer.remove(); viewer = null; }
    if (modelButton) {
      modelButton.disabled = false;
      modelButton.removeAttribute('aria-current');
    }
    stage.classList.remove('is-3d');
    notice.textContent = '';
    zoomButton.hidden = false;
  }
  function changeView(next) {
    showPhoto();
    index = next;
    const view = controls[index];
    full.href = view ? view.href : original.href;
    image.alt = view ? view.dataset.alt : original.alt;
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    image.src = full.href;
    controls.forEach((item,i) => {
      if (i===index) item.setAttribute('aria-current','true');
      else item.removeAttribute('aria-current');
    });
  }

  controls.forEach((link, i) => link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    changeView(i);
  }));
  if (typeof overlay.showModal === 'function') {
    zoomButton.hidden = false;
    const zoomed = new Image();
    function render() {
      photo.classList.remove('magnified');
      zoomed.src = full.href;
      zoomed.alt = image.alt;
      photo.replaceChildren(zoomed);
      find('.zoom-foot span').textContent = controls.length > 1 ?
        controls[index].textContent+' · '+(index+1)+' / '+controls.length : '';
    }
    function open(e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      render();
      overlay.showModal();
    }
    zoomed.addEventListener('click', () => photo.classList.toggle('magnified'));
    zoomButton.addEventListener('click',open);
    full.addEventListener('click',open);
    find('[data-close]').addEventListener('click', () => overlay.close());
    function step(amount) {
      if (controls.length < 2) return;
      changeView((index + amount + controls.length) % controls.length);
      render();
    }
    all('[data-step]').forEach(button => {
      button.hidden = controls.length < 2;
      button.addEventListener('click', () => step(Number(button.dataset.step)));
    });
    overlay.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  if (!modelButton) return;
  modelButton.hidden = false;
  let attempt = 0;
  controls[0].addEventListener('click', () => { attempt++; });
  modelButton.addEventListener('click', async () => {
    if (modelButton.disabled || stage.classList.contains('is-3d')) return;
    const token = ++attempt;
    const fail = () => {
      if (token !== attempt) return;
      attempt++;
      viewer?.remove();
      viewer = null;
      showPhoto();
      notice.textContent = '3D is unavailable. The studio photograph is still available to enlarge.';
    };
    const ready = () => {
      if (attempt !== token) return;
      clearTimeout(timer);
      viewer.classList.remove('pending');
      stage.classList.add('is-3d');
      controls[0].removeAttribute('aria-current');
      modelButton.setAttribute('aria-current','true');
      modelButton.disabled = false;
      zoomButton.hidden = true;
      notice.textContent = 'Drag or use the arrow keys to rotate. Choose In the studio to return to the photograph.';
    };
    try {
      if (!document.createElement('canvas').getContext('webgl2')) return fail();
      modelButton.disabled = true;
      notice.textContent = 'Loading the sculpture…';
      timer = setTimeout(fail, 20000);
      await import('https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js');
      if (token !== attempt) return;
      viewer?.remove();
      viewer = document.createElement('model-viewer');
      viewer.setAttribute('alt','The Golden Child, a limestone fish emerging from an egg');
      viewer.setAttribute('camera-controls','');
      viewer.setAttribute('loading','eager');
      viewer.setAttribute('environment-image','neutral');
      viewer.setAttribute('shadow-intensity','1');
      viewer.addEventListener('load', ready, {once:true});
      viewer.addEventListener('error', fail, {once:true});
      viewer.src = '/fish-egg.glb';
      viewer.classList.add('pending');
      stage.append(viewer);

    } catch { fail(); }
  });
}
if (find('.enlarge')) setupViewer();

function setupForm(form) {
  const field = key => form.elements.namedItem(key);
  const choices = field('artwork');
  const topic = field('inquiry_type');
  const reference = find('#reference');
  const intro = find('#intro');
  const baseIntro = intro.textContent;
  const status = find('.status');
  const backup = find('[data-copy]');
  const send = find('.send');
  const selectedId = () => choices.selectedOptions[0].dataset.id;
  const matches = Array.from(choices.options).find(option => option.dataset.id && option.dataset.id === params.get('work'));
  if (matches) choices.value = matches.value;
  if (params.get('visit') === '1') topic.value = 'Studio visit';
  else if (matches) topic.value = 'Artwork enquiry';

  const adjust = find('[data-adjust]');
  if (matches || params.get('visit') === '1') {
    adjust.hidden = false;
    choices.parentElement.hidden = true;
    topic.parentElement.hidden = true;
    adjust.addEventListener('click', () => {
      choices.parentElement.hidden = false;
      topic.parentElement.hidden = false;
      adjust.hidden = true;
      topic.focus();
    });
  }
  function update() {
    const id = selectedId();
    const isVisit = topic.value === 'Studio visit';
    const headline = isVisit ? 'Request a studio visit' : id ? 'Enquire about '+choices.value : 'Enquire';
    find('h1').textContent = headline;
    intro.textContent = isVisit ? 'Visits are by appointment. Suggest a few days that suit you and Lauren will reply to arrange a time.' :
      id ? 'Ask Lauren about dimensions, availability, pricing or seeing this work in person.' : baseIntro;
    find('#prompt').textContent = isVisit ? 'Preferred days and message' : 'Your message';
    field('subject').value = 'Lauren Super / '+topic.value+(id ? ' / '+choices.value : '');
    field('artwork_url').value = id ? new URL('/works/'+id+'/',canonical).href : '';
    reference.hidden = !id;
    if (id) {
      reference.href = '/works/'+id+'/';
      const thumbnail = new Image();
      thumbnail.alt = '';
      thumbnail.src = choices.selectedOptions[0].dataset.preview;
      reference.replaceChildren(thumbnail, 'View '+choices.value);
    }
    backup.hidden = true;
    status.textContent = '';
  }
  choices.addEventListener('change', () => {
    if (selectedId() && topic.value==='General enquiry') topic.value='Artwork enquiry';
    if (!selectedId() && topic.value==='Artwork enquiry') topic.value='General enquiry';
    update();
  });
  topic.addEventListener('change', update);
  update();
  form.addEventListener('input', () => track('enquiry_start',selectedId()), {once:true});
  backup.addEventListener('click', () => copy([field('subject').value,field('artwork_url').value,field('message').value].filter(Boolean).join('\n\n'),status,'Message copied. Your enquiry has not been sent.'));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (send.disabled) return;
    const visit = topic.value === 'Studio visit';
    const id = selectedId();
    const payload = new FormData(form);
    backup.hidden = true;
    const fields = Array.from(form.elements).filter(item => !item.disabled);
    fields.forEach(item => item.disabled=true);
    adjust.disabled = true;
    status.textContent = 'Sending…';
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),20000);
    try {
      const response = await fetch(form.action, {method:'POST', body:payload, signal:controller.signal});
      if (!response.ok || !(await response.json()).success) throw new Error('Submission failed');
      track('enquiry_success',id);
      status.textContent = visit ? 'Thank you. Your request was sent. Lauren will reply to agree a time.' : 'Thank you. Your enquiry was sent to Lauren.';
      field('message').value = '';
      field('name').value = '';
      field('email').value = '';
      status.focus();
    } catch {
      track('enquiry_error',id);
      status.textContent = 'We could not confirm delivery. Your message is still here. Try again or copy it to keep a draft.';
      backup.hidden = false;
      status.focus();
    } finally {
      clearTimeout(timeout);
      fields.forEach(item => item.disabled=false);
      adjust.disabled = false;
    }
  });
}
if (find('form')) setupForm(find('form'));
if (location.hash === '#inquiries' && !find('form')) location.replace('/enquire/');
