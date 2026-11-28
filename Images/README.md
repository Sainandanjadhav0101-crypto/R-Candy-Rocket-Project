# Images

> Part of the [R-Candy Rocket Project](../README.md) documentation.

This folder is the single source of truth for all images. At build time the website copies it to `website/public/images/`.

## Folder structure

| Folder | Contents |
| --- | --- |
| [project](project) | Original photographs of project activities, team and documentation |
| [prototype](prototype) | Original photographs of the prototype |
| [diagrams](diagrams) | Original conceptual SVG diagrams (CC BY 4.0) |
| [gallery](gallery) | Additional photographs and the gallery manifest `gallery.json` |

## Original photographs

| File | Description |
| --- | --- |
| [airframe-on-launch-rod.jpg](prototype/airframe-on-launch-rod.jpg) | Airframe on vertical guide rod |
| [nose-cone-and-body-tube.jpg](prototype/nose-cone-and-body-tube.jpg) | Nose cone fitted to body tube (number plate blurred) |
| [nozzle-aft-end-view.jpg](prototype/nozzle-aft-end-view.jpg) | Aft closure and nozzle opening |
| [airframe-top-view-on-stand.jpg](prototype/airframe-top-view-on-stand.jpg) | Airframe on stand, top view |
| [motor-aft-interior-view.jpg](prototype/motor-aft-interior-view.jpg) | Aft interior view (out of focus) |

Photographs were resized/re-encoded without metadata. Photographs depicting propellant preparation, construction steps or test events are not published.

## Website screenshots

| File | Description |
| --- | --- |
| [website-home.jpg](project/website-home.jpg) | Home page of the project website |
| [website-nozzle-design.jpg](project/website-nozzle-design.jpg) | Nozzle Design page |
| [website-gallery.jpg](project/website-gallery.jpg) | Gallery page |

Screenshots are used in the repository README only; they are not shown in the website gallery.

## Conceptual diagrams

| File | Description |
| --- | --- |
| [banner.svg](diagrams/banner.svg) | Repository and website banner (dark) |
| [banner-light.svg](diagrams/banner-light.svg) | Repository banner for GitHub light mode |
| [rocket-system-concept.svg](diagrams/rocket-system-concept.svg) | Conceptual rocket system |
| [de-laval-nozzle.svg](diagrams/de-laval-nozzle.svg) | Conceptual De Laval nozzle with qualitative trends |
| [research-workflow.svg](diagrams/research-workflow.svg) | Fifteen-stage research workflow |
| [engineering-disciplines-map.svg](diagrams/engineering-disciplines-map.svg) | Engineering disciplines map |
| [project-timeline.svg](diagrams/project-timeline.svg) | Project timeline |
| [scientific-method.svg](diagrams/scientific-method.svg) | Scientific methodology cycle |

All diagrams are educational and conceptual. They are **not to scale and are not manufacturing drawings**.

## Photograph policy

- Only **original photographs** taken by or for the project team may be added.
- **Never** add AI-generated, edited-to-mislead or stock images as photographs of the prototype.
- Do not publish photographs that reveal construction or preparation procedures.
- Obtain consent from anyone identifiable in a photograph.
- Remove location metadata (EXIF GPS) before upload if privacy is a concern.

## How to add a photograph

1. Resize to about 1600–2400 px on the long edge and save as `.jpg` or `.webp` (ideally under 500 KB).
2. Use a descriptive lowercase file name, e.g. `prototype/nozzle-external-view-01.jpg`.
3. Copy the file into `Images/prototype/`, `Images/project/` or `Images/gallery/`.
4. Add an entry to [gallery/gallery.json](gallery/gallery.json):

```json
{
  "file": "prototype/nozzle-external-view-01.jpg",
  "title": "Nozzle — external view",
  "caption": "Original photograph of the project nozzle, taken during documentation on 20XX-MM-DD.",
  "alt": "Close-up photograph of a metal converging–diverging nozzle resting on a laboratory bench.",
  "category": "prototype",
  "kind": "photograph",
  "credit": "Photo: [Name]",
  "date": "20XX-MM-DD",
  "width": 2000,
  "height": 1500
}
```

5. Run `npm run build` (or `npm run dev`) — the photograph appears in the gallery, labelled **Original photograph**, and on the Results page.
