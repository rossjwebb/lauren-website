"""Public artwork records. The slug is a permanent link; keep it when updating a caption."""
from dataclasses import dataclass

@dataclass(frozen=True)
class Work:
    slug: str
    title: str
    medium: str
    text: str
    views: tuple  # file stem, short label, alternative text
    series: str = ''
    film: bool = False

OIL = 'Oil on canvas'
FLOWERS = 'Botanical series'
STONE = 'Hand-carved limestone'
RESIN = 'Resin trilogy'

paintings = [
    Work('cosmos', 'Cosmos', OIL,
         'A face appears behind the white petals of a cosmos. Look again and the lines of the eyes, nose and lips seem to sit on the surface of the flower.',
         (('cosmos', 'Full work', 'A woman’s face seen through the white petals of a cosmos flower'),
          ('cosmos-eye', 'Detail', 'An eye painted across a translucent petal'),
          ('cosmos-gallery', 'In the gallery', 'The complete painting hanging on a grey gallery wall')), FLOWERS),
    Work('bliss', 'Bliss', OIL,
         'A Cape Town sunset seen from two perspectives. Clouds roll over a purple beach, catching the last bright shimmer of light.',
         (('bliss', 'In the gallery', 'A sunset painting between two sculptures on plinths'),
          ('bliss-detail', 'Painting', 'Gold and orange clouds above blue waves and a violet beach'))),
    Work('camo', 'The Camo Series', 'Large-scale oils on canvas',
         'A fish swims through sweets. A face almost disappears into the same bright colours. These paintings ask how easily children can get lost in the rush of images around them.',
         (('camo-fish', 'Fish', 'A rainbow-coloured fish camouflaged among sweets'),
          ('camo-install', 'Installation', 'Colourful large oil paintings displayed together in the gallery'),
          ('lucky-wide', 'Gallery view', 'The Camo paintings seen from across the gallery'),
          ('lucky-closer', 'Hidden face', 'A face camouflaged among brightly coloured sweets'),
          ('lucky-close', 'Fin detail', 'Brushstrokes forming the fish’s fins'),
          ('camo-close', 'Detail', 'Sweets blending into the colours of a fish'))),
    Work('pink-hibiscus', 'Pink Hibiscus', OIL,
         'Two pink blooms emerge from a dark ground. The botanical series grew out of a search for beauty during a difficult time in Hampstead Garden Suburb.',
         (('hibiscus-pink', 'Full work', 'Two pale pink hibiscus flowers against black'),
          ('hibiscus-closeup', 'Detail', 'Fine pink veins running across a hibiscus petal')), FLOWERS),
    Work('purple-hibiscus', 'Purple Hibiscus', OIL,
         'Shadows between the folds of a hibiscus turn from violet to deep blue. Against the dark background, the outer edges of the petals catch the light.',
         (('hibiscus-purple', 'Full work', 'A violet hibiscus with pale ruffled petals'),
          ('hibiscus-purple-close', 'Detail', 'The edge of a lavender petal against a dark ground')), FLOWERS),
    Work('peony', 'Peony', OIL,
         'A single red flower fills the canvas. The folds of the petals are picked out in light, while the outer leaves almost disappear into the ground.',
         (('peony', 'Full work', 'A deep red peony with a gold centre against a dark ground'),), FLOWERS)
]

sculpture = [
    Work('mark', 'Mark', 'Resin, glass, taxidermied fish',
         'A gilded figure sits on a glass tank, fishing for the next generation. The work considers the people who shape our social media feeds and the masks they wear.',
         (('mark-2', 'Full work', 'A gilded figure casts a line into the glass tank beneath him'),
          ('mark-1', 'Studio view', 'The same figure and fish lit against a dark studio background'))),
    Work('the-golden-child', 'The Golden Child', STONE,
         'A fish emerges from a golden egg. Carved by hand from limestone, the sculpture imagines a treasured child born into a world of constant exposure.',
         (('golden-child-lauren', 'In the studio', 'Lauren Super in her studio beside the carved limestone fish and egg'),)),
    Work('seed', 'Seed', STONE,
         'A mother holds her child as a fish slowly consumes them both. Carved into the same piece of stone, the figures ask what the digital world might swallow up.',
         (('seed-1', 'Front', 'A limestone mother and child encircled by a fish'),
          ('seed-2', 'Side', 'The curved limestone carving seen from the side'))),
    Work('unfiltered', 'Unfiltered', 'Glass and oil, rotating sculpture',
         'A viewer catches their own reflection through a Snapchat mask as the glass turns. The piece explores what it feels like to grow up constantly on display.',
         (('unfiltered', 'Front', 'A portrait and a strawberry face filter painted on glass'),
          ('unfiltered-side', 'Side', 'Two portraits seen on separate planes of the glass'),
          ('unfiltered-back', 'Reverse', 'The reflective side of the glass with the back of a head'))),
    Work('smother', 'Smother', 'Ceramic',
         'An impulse to protect can become suffocating. This piece explores the weight of motherhood and the desire to keep children safe from the pull of social media.',
         (('smother', 'Full work', 'A ceramic scene of a larger figure reaching towards a smaller one'),)),
    Work('leroy', 'Leroy', 'Ceramic life sculpture',
         '“A nod to my African heritage — blending a traditional mask aesthetic with a metallic finish that catches the eye and reflects the beauty I remember from home.”',
         (('leroy-bust', 'Full work', 'A ceramic portrait bust with a burnished metallic surface'),
          ('leroy', 'Detail', 'Light on the textured surface of the cheek, eye and nose'))),
    Work('analogy', 'Analogy', 'Resin',
         'Lucky charms are suspended inside a transparent fish. The first work in the trilogy introduces Lauren’s study of consumption.',
         (('analogy', 'Film', 'A clear resin fish filled with brightly coloured charms'),), RESIN, True),
    Work('dopamine', 'Dopamine', 'Resin',
         'Medicine and make-up are packed into the body of a fish. This second work in the trilogy explores the appeal of a fleeting reward.',
         (('dopamine', 'Film', 'A rotating resin fish filled with red, white and silver objects'),), RESIN, True),
    Work('euphoria', 'Euphoria', 'Resin',
         'The last fish in the trilogy catches the light in flashes of gold. It represents the brief peak of pleasure that follows consumption.',
         (('euphoria', 'Film', 'A translucent fish flecked with gold on a revolving white stand'),), RESIN, True),
    Work('the-milk-splat', 'The Milk Splat', 'Resin',
         'A fish rests in a spreading pool of white resin. The closing piece in Lauren’s exploration of masking and consumption returns to the search for substance beneath the surface.',
         (('milk-splat', 'Full work', 'A translucent fish resting on a splash of white resin'),))
]

galleries = {'paintings': paintings, 'sculpture': sculpture}
