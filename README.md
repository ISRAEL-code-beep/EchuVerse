# EchuVerse

Welcome to the source code for **EchuVerse**, my personal portfolio website. I use this site to present my work, share selected projects, and make it easier for visitors to explore the different areas I work in.

## About the site

EchuVerse is a responsive, static website built with:

- HTML5 for page structure and content
- CSS3 and Sass for layout, styling, and responsive behaviour
- JavaScript for navigation transitions, project search, and interactive previews
- jQuery and supporting scripts used by the original site foundation

## Project sections

The portfolio is organised into these areas:

- **Web Development** — websites, landing pages, and web experiences
- **Graphic Design** — selected visual and graphic design work
- **Video Editing** — promotional videos and other edited video projects
- **Data Visualization** — data-focused visual work
- **AI Automation** — automation-related projects
- **Future Projects** — a space for work that is still in progress or planned

Some sections may contain work in progress or placeholder content while I continue updating the portfolio.

## Run the website locally

This is a static website, so it does not require a build step.

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a browser.

For a more reliable local preview, you can also run a simple local server from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Project structure

```text
echuverse/
├── index.html
├── web-development/
├── graphic-design/
├── video-editing/
├── data-visualization/
├── ai-automation/
├── future-projects/
├── assets/
│   ├── css/
│   ├── js/
│   ├── sass/
│   └── webfonts/
├── images/
│   ├── designs/
│   ├── projects/
│   └── video-thumbnails/
├── LICENSE
└── README.md
```

## Updating the portfolio

- To update a project, edit the relevant category page and change its title, description, image, and destination link.
- Store image assets in the appropriate folder inside `images/` and use relative paths from the page that references them.
- Keep project thumbnails descriptive and add useful `alt` text to images.
- The project category pages share `assets/css/projects.css` and `assets/js/projects.js`.
- The Graphic Design page also uses `assets/css/designs.css` and `assets/js/designs.js`.

## Credits and licensing

I customised this portfolio for EchuVerse, but its original design foundation is **Photon by HTML5 UP**. The original template and third-party libraries remain subject to their respective licences and attribution requirements. The applicable Photon licence is included in the [`LICENSE`](LICENSE) file.

This repository also includes third-party libraries and assets. Their original notices and licence terms should be retained when redistributing or modifying those files.

---

Built and maintained as my personal portfolio: **EchuVerse**.

EchuVerse is my personal creative portfolio, built to showcase my work and digital projects.
