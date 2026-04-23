const projectGroups = {
  robotics: [
    {
      title: "LiDAR Obstacle Detection & Clustering",
      image: "assets/projects/lidar-clustering.png",
      summary: "3D point-cloud pipeline for ground removal, Euclidean clustering, and obstacle box extraction.",
      link: "https://github.com/aravi-2001/lidar-obstacle-detection",
      meta: ["C++17", "PCL"],
      stack: ["RANSAC", "Open3D", "Point Clouds"],
    },
    {
      title: "Robot Path Planner",
      image: "assets/projects/robot-path-planner.gif",
      summary: "Interactive planning visualizer comparing Dijkstra, A*, Weighted A*, RRT, RRT*, and RRT-Connect.",
      link: "https://github.com/aravi-2001/robot-path-planner",
      meta: ["C++", "Planning"],
      stack: ["OpenGL", "RRT", "A*"],
    },
    {
      title: "Model-Based RL for Car Parking",
      image: "assets/projects/rl-parking.png",
      summary: "Goal-conditioned parking with learned dynamics models and Cross-Entropy Method planning.",
      link: "https://github.com/aravi-2001/mbrl-car-parking",
      meta: ["Python", "Robotics"],
      stack: ["PyTorch", "CEM", "highway-env"],
    },
  ],
  vision: [
    {
      title: "YOLOv8 + ByteTrack Detection & Tracking",
      image: "assets/projects/yolo-tracking.jpg",
      summary: "Real-time multi-object detection and persistent tracking across video frames and live streams.",
      link: "https://github.com/aravi-2001/object-detection-and-tracking",
      meta: ["Python", "Tracking"],
      stack: ["YOLOv8", "ByteTrack", "OpenCV"],
    },
    {
      title: "3D Reconstruction",
      image: "assets/projects/3d-reconstruction.png",
      summary: "Structure-from-motion pipeline with epipolar geometry, pose recovery, triangulation, and RANSAC.",
      link: "https://github.com/aravi-2001/3d-reconstruction",
      meta: ["Python", "Geometry"],
      stack: ["SVD", "RANSAC", "SfM"],
    },
    {
      title: "Homography Estimation & Augmented Reality",
      image: "assets/projects/homography-ar.png",
      summary: "Feature matching, robust homography estimation, panorama stitching, and planar AR overlays.",
      link: "https://github.com/aravi-2001/homography-augmented-reality",
      meta: ["Python", "AR/VR"],
      stack: ["SIFT", "BRIEF", "OpenCV"],
    },
    {
      title: "Photometric Stereo",
      image: "assets/projects/photometric-stereo.png",
      summary: "Surface-normal and albedo reconstruction from lighting variation with integration-based shape recovery.",
      link: "https://github.com/aravi-2001/photometric-stereo",
      meta: ["Python", "3D Vision"],
      stack: ["Normals", "Albedo", "Reconstruction"],
    },
    {
      title: "Lucas-Kanade Object Tracking",
      image: "assets/projects/lucas-kanade.png",
      summary: "Optical-flow-based tracking with affine motion modeling and template correction for drift handling.",
      link: "https://github.com/aravi-2001/lucas-kanade-tracking",
      meta: ["Python", "Tracking"],
      stack: ["Optical Flow", "Affine", "Classical CV"],
    },
    {
      title: "Bag of Visual Words & Spatial Pyramid Matching",
      image: "assets/projects/visual-words.png",
      summary: "Scene recognition with filter-bank features, visual vocabularies, and multi-scale spatial encoding.",
      link: "https://github.com/aravi-2001/visual-words-scene-recognition",
      meta: ["Python", "Recognition"],
      stack: ["k-means", "SPM", "Scene Classification"],
    },
    {
      title: "Neural Networks for Recognition",
      image: "assets/projects/neural-networks.png",
      summary: "Recognition systems built from scratch to understand optimization, backpropagation, and learned features.",
      link: "https://github.com/aravi-2001/neural-networks-from-scratch",
      meta: ["Python", "Deep Learning"],
      stack: ["NumPy", "Backprop", "Recognition"],
    },
  ],
  ml: [
    {
      title: "Palmer Penguins Classifier",
      image: "assets/projects/palmer-penguins.png",
      summary: "AutoML comparison using PyCaret and AutoKeras for multi-class penguin species classification.",
      link: "https://github.com/aravi-2001/penguin-species-classifier",
      meta: ["Python", "AutoML"],
      stack: ["PyCaret", "AutoKeras", "Gradio"],
    },
    {
      title: "Movie + Snack Recommender",
      image: "assets/projects/movie-snack.png",
      summary: "Recommendation pipeline that pairs films with snacks using genre and preference-driven features.",
      link: "https://github.com/aravi-2001/movie-snack-recommender",
      meta: ["Python", "Recommender"],
      stack: ["PyCaret", "NumPy", "CSV"],
    },
    {
      title: "Amazon Review Sentiment Analysis",
      image: "assets/projects/amazon-sentiment.png",
      summary: "Scraping and sentiment analysis pipeline for extracting customer pain points and product insights.",
      link: "https://github.com/aravi-2001/amazon-review-sentiment-analysis",
      meta: ["Python", "NLP"],
      stack: ["NLTK", "VADER", "Web Scraping"],
    },
    {
      title: "Tennis Match Outcome Prediction",
      image: "assets/projects/tennis-prediction.png",
      summary: "Match prediction system using historical form, surface-specific stats, and time-weighted features.",
      link: "https://github.com/aravi-2001/tennis-match-predictor",
      meta: ["Python", "Predictive Modeling"],
      stack: ["scikit-learn", "Feature Engineering", "Analytics"],
    },
  ],
  trustworthy: [
    {
      title: "Adversarial Attacks on Street Signs",
      image: "assets/projects/adversarial-street-signs.png",
      summary: "FGM and PGD attacks on a ResNet-18 classifier, with robustness analysis and visualization.",
      link: "https://github.com/aravi-2001/adversarial-attacks-street-signs",
      meta: ["Python", "Adversarial ML"],
      stack: ["PyTorch", "PGD", "Saliency"],
    },
    {
      title: "Fooled by AI",
      image: "assets/projects/fooled-by-ai.png",
      summary: "Adversarial attack study for autonomous vehicle perception using moon-image perturbation and pipeline analysis.",
      link: "https://github.com/aravi-2001/fooled-by-ai",
      meta: ["Python", "Trustworthy AI"],
      stack: ["Perception", "Simulation", "Adversarial Analysis"],
    },
  ],
  cpp: [
    {
      title: "Minesweeper",
      image: "assets/projects/minesweeper.png",
      summary: "Classic Minesweeper rebuilt in C++17 with SDL2, runtime-generated graphics, and procedural audio.",
      link: "https://github.com/aravi-2001/minesweeper",
      meta: ["C++17", "Game Build"],
      stack: ["SDL2", "Audio", "UI Logic"],
    },
  ],
};

const renderGroup = (groupId, items) => {
  const container = document.getElementById(`${groupId}-grid`);
  if (!container) return;

  container.innerHTML = items
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-media">
            <img src="${project.image}" alt="${project.title}" />
          </div>
          <div class="project-body">
            <div class="meta-row">
              ${project.meta.map((item) => `<span class="meta-pill">${item}</span>`).join("")}
            </div>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <div class="stack-row">
              ${project.stack.map((item) => `<span>${item}</span>`).join("")}
            </div>
            <a class="project-link" href="${project.link}" target="_blank" rel="noreferrer">View GitHub Repo</a>
          </div>
        </article>
      `,
    )
    .join("");
};

Object.entries(projectGroups).forEach(([groupId, items]) => renderGroup(groupId, items));
