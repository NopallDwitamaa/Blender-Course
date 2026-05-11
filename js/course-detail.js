const courses = {
  "blender-beginner": {
    title: "Blender Beginner",
    level: "Beginner Course",
    modules: "6 Modules",
    description:
      "This course introduces Blender from zero. You will learn the interface, navigation, simple modeling, object editing, basic materials, and how to create your first clean 3D portfolio project.",
    portfolio:
      "You will create a simple 3D room scene with furniture, basic lighting, camera composition, and a final rendered portfolio image.",
    images: [
      "Assets/images/aboutimage1.jpg",
      "Assets/images/aboutimage2.jpg",
      "Assets/images/heroo.png",
      "Assets/images/aboutimage1.jpg"
    ],
    learn: [
      "Blender interface and viewport navigation",
      "Basic mesh modeling and object editing",
      "Simple materials and colors",
      "Camera setup and beginner lighting",
      "Rendering a clean portfolio preview"
    ]
  },

  "hard-surface": {
    title: "Hard Surface Modeling",
    level: "Intermediate Course",
    modules: "8 Modules",
    description:
      "This course focuses on creating clean mechanical objects and sci-fi assets. You will learn shape blocking, beveling, detail layering, topology control, and professional hard-surface workflow.",
    portfolio:
      "You will create a detailed sci-fi crate or mechanical prop with clean edges, panel details, material variation, and a finished render.",
    images: [
      "Assets/images/aboutimage2.jpg",
      "Assets/images/heroo.png",
      "Assets/images/aboutimage1.jpg",
      "Assets/images/aboutimage2.jpg"
    ],
    learn: [
      "Hard-surface modeling workflow",
      "Bevels, modifiers, and clean object structure",
      "Mechanical panel and detail creation",
      "Material separation for sci-fi assets",
      "Portfolio render for product-style presentation"
    ]
  },

  "lighting-rendering": {
    title: "Lighting & Rendering",
    level: "Intermediate Course",
    modules: "7 Modules",
    description:
      "This course teaches cinematic lighting, camera angles, composition, render settings, and how to make your 3D scene feel polished and professional.",
    portfolio:
      "You will create a cinematic object render with dramatic lighting, depth, color mood, and final post-ready composition.",
    images: [
      "Assets/images/heroo.png",
      "Assets/images/aboutimage1.jpg",
      "Assets/images/aboutimage2.jpg",
      "Assets/images/heroo.png"
    ],
    learn: [
      "Lighting types and scene mood",
      "Camera composition for 3D renders",
      "Cycles and Eevee render settings",
      "Color contrast and visual focus",
      "Final cinematic portfolio render"
    ]
  },

  "environment-design": {
    title: "Environment Design",
    level: "Advanced Course",
    modules: "9 Modules",
    description:
      "This course helps you build immersive 3D environments. You will learn scene planning, asset placement, world building, lighting direction, and environmental storytelling.",
    portfolio:
      "You will create a stylized environment scene with terrain, props, lighting, atmosphere, and a portfolio-ready final shot.",
    images: [
      "Assets/images/aboutimage1.jpg",
      "Assets/images/heroo.png",
      "Assets/images/aboutimage2.jpg",
      "Assets/images/aboutimage1.jpg"
    ],
    learn: [
      "Scene layout and environment blocking",
      "Asset placement and visual hierarchy",
      "Lighting for mood and storytelling",
      "Creating depth with foreground and background",
      "Final environment portfolio composition"
    ]
  },

  "animation-basics": {
    title: "Animation Basics",
    level: "Beginner Course",
    modules: "6 Modules",
    description:
      "This course introduces animation in Blender. You will learn keyframes, timing, camera movement, object motion, interpolation, and basic animation polish.",
    portfolio:
      "You will create a short animated product shot with camera movement, object motion, lighting, and a simple final sequence.",
    images: [
      "Assets/images/aboutimage2.jpg",
      "Assets/images/aboutimage1.jpg",
      "Assets/images/heroo.png",
      "Assets/images/aboutimage2.jpg"
    ],
    learn: [
      "Keyframe animation fundamentals",
      "Timeline and graph editor basics",
      "Camera movement and object motion",
      "Timing and spacing for smooth animation",
      "Exporting a short animation preview"
    ]
  },

  "material-texture": {
    title: "Material & Texture",
    level: "Intermediate Course",
    modules: "7 Modules",
    description:
      "This course teaches materials and textures in Blender. You will learn procedural materials, image textures, roughness, metallic settings, and shader-based surfaces.",
    portfolio:
      "You will create a material study board with realistic surfaces such as metal, plastic, fabric, and glass for your portfolio.",
    images: [
      "Assets/images/heroo.png",
      "Assets/images/aboutimage2.jpg",
      "Assets/images/aboutimage1.jpg",
      "Assets/images/heroo.png"
    ],
    learn: [
      "Material properties and shader basics",
      "Procedural texture workflow",
      "Image texture setup",
      "Roughness, metallic, and normal maps",
      "Rendering material samples professionally"
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const courseKey = params.get("course") || "blender-beginner";
const course = courses[courseKey] || courses["blender-beginner"];

const courseTitle = document.getElementById("courseTitle");
const courseLevel = document.getElementById("courseLevel");
const courseModules = document.getElementById("courseModules");
const courseDescription = document.getElementById("courseDescription");
const coursePortfolio = document.getElementById("coursePortfolio");
const courseLearnList = document.getElementById("courseLearnList");
const courseMainImage = document.getElementById("courseMainImage");
const courseThumbnails = document.getElementById("courseThumbnails");

document.title = `${course.title} - VisualSkill`;

courseTitle.textContent = course.title;
courseLevel.textContent = course.level;
courseModules.textContent = course.modules;
courseDescription.textContent = course.description;
coursePortfolio.textContent = course.portfolio;
courseMainImage.src = course.images[0];
courseMainImage.alt = `${course.title} portfolio preview`;

course.learn.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = item;
  courseLearnList.appendChild(li);
});

course.images.forEach((image, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = index === 0 ? "is-active" : "";

  const img = document.createElement("img");
  img.src = image;
  img.alt = `${course.title} thumbnail ${index + 1}`;

  button.appendChild(img);

  button.addEventListener("click", () => {
    courseMainImage.src = image;

    courseThumbnails.querySelectorAll("button").forEach((thumb) => {
      thumb.classList.remove("is-active");
    });

    button.classList.add("is-active");
  });

  courseThumbnails.appendChild(button);
});
