# Home design QA

The comparison uses the supplied `Bold-Home.dc.html` with its original markup and the project's local Manrope and Playfair Display fonts. Chrome rendered the desktop views at 1440 CSS pixels wide and device scale 1, with reduced motion enabled. The hero captures measure 1440 × 1000. The full reference measures 1440 × 6596 and the full Home capture measures 1440 × 7755. The mobile Home capture measures 390 × 844 at the same scale.

The full-page comparison and focused hero and founder crops are in the local temporary `elevia-home-qa` directory as `full-comparison.png`, `desktop-comparison.png`, and `founder-comparison.png`. The updated mobile navbar is visible in `home-mobile.jpg`.

The reference and Home use the same hero typography, palette, arch geometry, watermark, and marquee placement. The statement, service rows, ladder, metrics, and contact footer follow the reference's spacing, copy, and display type. The Home work panel retains Elevia's horizontal showcase. The founders panel uses the studio portraits and adds Ravi in a second row. The shared navbar uses the six original site links.

The first mobile capture put Contact on a line by itself. The updated capture shows two balanced rows at 390 pixels. The first desktop comparison also showed an extra inset in the founder panel. The focused comparison confirms that the portrait and heading now align with the reference and that Khushi's heading wraps at the same points.

The production build passed. Chrome verified the shared links through the main routes, the carousel's next and previous buttons and keyboard navigation, and image loading for both portraits. The page reported no JavaScript exceptions.

final result: passed
