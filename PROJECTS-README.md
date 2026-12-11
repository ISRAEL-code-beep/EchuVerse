# Maintaining the portfolio

These notes cover the main files to edit when updating EchuVerse.

## Project category pages

Each category has its own `index.html` file:

| Section | Page |
| --- | --- |
| Web Development | `web-development/index.html` |
| Graphic Design | `graphic-design/index.html` |
| Video Editing | `video-editing/index.html` |
| Data Visualization | `data-visualization/index.html` |
| AI Automation | `ai-automation/index.html` |
| Future Projects | `future-projects/index.html` |

## Adding or updating a project

1. Open the relevant category page.
2. Find the project card inside the project grid.
3. Update its heading and description.
4. Replace the image path and write meaningful alternative text.
5. Update the project link.
6. If the link opens a new tab, keep `target="_blank"` together with `rel="noopener noreferrer"`.

The category pages use the shared project stylesheet and script. Avoid copying category-specific styles into the shared files unless the change should apply to every category.

## Graphic design gallery

Add or update design cards in `graphic-design/index.html`. Keep the `data-design` value aligned with the card's position in the gallery so the image viewer opens the correct design.

## Video editing gallery

Video preview thumbnails are stored in `images/video-thumbnails/`. Keep the thumbnail paths relative to `video-editing/index.html`. Update the corresponding video destination in the card when replacing a video.

## Deployment

The site is static. The repository root is the publish directory for Netlify or another static hosting provider. The included `netlify.toml` sets the publish directory to `.`.
