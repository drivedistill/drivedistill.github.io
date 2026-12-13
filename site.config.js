/* Edit this file to update the project metadata. See EDITING.md. */
window.DRIVEDISTILL = {
  // Add a url only when the author name should link to a profile page.
  authors: [
    { name: "Xiangyu Huang", affiliation: "1", url: "https://www.linkedin.com/in/xiangyuhuang/" },
    { name: "Zhenlin Hua", affiliation: "1" },
    { name: "Qiaoan Shen", affiliation: "1", url: "https://www.linkedin.com/in/qiaoan-shen/" },
    { name: "Han Zhou", affiliation: "1", url: "https://www.linkedin.com/in/han-zhou-32886b232/" },
    { name: "Shounak Sural", affiliation: "1", url: "https://www.linkedin.com/in/shounak-sural-466b53150/" },
    { name: "Ragunathan Rajkumar", affiliation: "1", url: "https://scholar.google.com/citations?user=6JU9KqgAAAAJ&hl=en" }
  ],
  affiliations: [
    { id: "1", name: "Carnegie Mellon University" }
  ],
  metadataPending: false,
  codeUrl: "https://github.com/jehrenstonemann/DriveDistill",
  codeStatus: "Public repository",
  // Author/title metadata comes from main.tex in the supplied source archive.
  // No publication year, venue, or arXiv identifier is inferred from the template.
  bibtex: `@unpublished{huang_drivedistill,
  title = {DriveDistill: A Unified Distillation Framework for Real-Time Autonomous Driving with Vision-Language-Action Models},
  author = {Huang, Xiangyu and Hua, Zhenlin and Shen, Qiaoan and Zhou, Han and Sural, Shounak and Rajkumar, Ragunathan},
  note = {Manuscript}
}`,
  background: {
    src: "night-driving.mp4",
    poster: "assets/images/night-driving.webp",
    illustrative: false
  },
  // These two videos are shown directly and autoplay muted on a loop.
  videos: [
    {
      id: "responsive-driving",
      title: "Faster, more responsive driving",
      src: "assets/videos/responsive-driving.mp4",
      poster: "assets/images/responsive-driving.webp",
      aspectRatio: "32 / 9"
    },
    {
      id: "post-hoc-commentary",
      title: "Post-hoc commentary",
      src: "post-hoc-commentary.mp4",
      poster: "assets/images/post-hoc-commentary.webp",
      aspectRatio: "16 / 9"
    }
  ]
};
