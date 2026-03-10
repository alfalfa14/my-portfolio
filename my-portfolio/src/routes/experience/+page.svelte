<script lang="ts">
  type Experience = {
    company: string;
    role: string;
    period: string;
    location: string;
    details: Array<string>;
  };

  type Skill = {
    category: string;
    items: Array<string>;
  };

  const experiences: Array<Experience> = [
    {
      company: "Guangzhou Lifang International Digital Technologies",
      role: "UI Designer Intern",
      period: "Jul 2025 – Sep 2025",
      location: "Chengdu, China",
      details: [
        "Aligned creative design principles and technology using Figma, Unity, and C#",
        "Communicated cross-functionally with 20+ developers in an agile setting",
        "Designed interactive digital products for cultural experiences",
        "Innovated prototypes and wireframes integrating cultural storytelling with digital interactivity",
      ],
    },
    {
      company: "University of Southern California",
      role: "Research Assistant — School of Cinematic Arts",
      period: "Jun 2024 – Jul 2024",
      location: "Los Angeles, CA",
      details: [
        "Advanced an AI-driven media project on memory and emotional awareness",
        "Applied user research, usability analysis, and prototype testing",
        "Translated behavioral and emotional data into actionable interface design strategies",
      ],
    },
    {
      company: "UC San Diego — Envision Arts & Engineering Maker Studio",
      role: "Lab / Studio Assistant",
      period: "Jan 2024 – Jun 2025",
      location: "San Diego, CA",
      details: [
        "Supported 300+ students in hands-on design projects",
        "Taught prototyping and problem-solving grounded in user needs",
        "Promoted collaboration across engineering and visual design",
      ],
    },
    {
      company: "Nanjing Museum",
      role: "Museum Curator Intern",
      period: "Aug 2023 – Sep 2023",
      location: "Nanjing, China",
      details: [
        "Delivered 3 major international exhibition projects",
        "Optimized user navigation flow and visual communication",
        "Translated and authored bilingual exhibition documents in Chinese and English",
      ],
    },
  ];

  const skills: Array<Skill> = [
    {
      category: "Design",
      items: ["UX/UI Design", "Interaction Design", "Prototyping", "Wireframing", "Design Systems", "User Research", "Usability Testing"],
    },
    {
      category: "Development",
      items: ["HTML", "CSS", "Svelte", "JavaScript", "TypeScript", "Responsive Web Design"],
    },
    {
      category: "Programming",
      items: ["Java", "Python", "C++", "C#", "SQL"],
    },
    {
      category: "Software",
      items: ["Figma", "Photoshop", "Illustrator", "InDesign", "Blender", "Unity", "Unreal Engine"],
    },
  ];
</script>

<div class="max-w-5xl mx-auto px-6 py-24">

  <p class="text-sm uppercase tracking-widest text-stone-400 mb-2">Experience</p>
  <h1 class="text-4xl font-bold text-stone-800 mb-16">Work & Research</h1>

  <div class="flex flex-col gap-6 mb-24">
    {#each experiences as exp}
      <div class="rounded-2xl border border-stone-200 bg-white p-8">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
          <h3 class="text-lg font-semibold text-stone-800">{exp.company}</h3>
          <span class="text-sm text-stone-400">{exp.period}</span>
        </div>
        <p class="text-stone-500 text-sm mb-1">{exp.role}</p>
        <p class="text-stone-400 text-xs mb-4">{exp.location}</p>
        {#each exp.details as detail}
          <p class="text-stone-500 text-sm">· {detail}</p>
        {/each}
      </div>
    {/each}
  </div>

  <p class="text-sm uppercase tracking-widest text-stone-400 mb-2">Skills</p>
  <h2 class="text-3xl font-bold text-stone-800 mb-10">Technical Skills</h2>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
    {#each skills as skillGroup}
      <div class="rounded-2xl border border-stone-200 bg-white p-8">
        <h3 class="text-sm uppercase tracking-widest text-stone-400 mb-4">{skillGroup.category}</h3>
        <div class="flex flex-wrap gap-2">
          {#each skillGroup.items as item}
            <span class="text-sm bg-stone-100 text-stone-600 px-3 py-1 rounded-full">{item}</span>
          {/each}
        </div>
      </div>
    {/each}
  </div>

</div>