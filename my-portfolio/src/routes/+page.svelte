<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";

  type Project = {
    title: string;
    description: string;
  };

  const featuredProjects: Array<Project> = [
    { title: "Footnow", description: "UX/UI Design" },
    { title: "TrackPack", description: "Product Design" },
    { title: "HappyHour", description: "Interaction Design" },
    { title: "Lanterns", description: "Digital Media" },
  ];
</script>

<div class="max-w-5xl mx-auto px-6">

  <!-- Hero Section -->
  <section class="min-h-[90vh] flex flex-col justify-center py-24">
    <div class="flex flex-col lg:flex-row items-center gap-16">
      <div class="flex-1">
        <p class="text-sm uppercase tracking-widest text-stone-400 mb-4">UX/UI Designer & Developer</p>
        <h1 class="text-5xl lg:text-7xl font-bold text-stone-800 leading-tight mb-6">
          Hi, I'm<br/>Shangyi.
        </h1>
        <p class="text-lg text-stone-500 max-w-md mb-8 leading-relaxed">
          Interdisciplinary designer at the University of Chicago, combining human-centered design with emerging technologies.
        </p>
        <div class="flex gap-4">
          <Button href="/projects">View Projects</Button>
          <Button href="/about" variant="outline">About Me</Button>
        </div>
      </div>
      <div class="flex-none">
        <img
          src="/photo1.jpeg"
          alt="Shangyi Zhou"
          class="w-72 h-96 object-cover rounded-2xl shadow-2xl"
        />
      </div>
    </div>
  </section>

  <!-- Featured Projects -->
  <section class="py-16">
    <p class="text-sm uppercase tracking-widest text-stone-400 mb-2">Selected Work</p>
    <h2 class="text-3xl font-bold text-stone-800 mb-12">Featured Projects</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {#each featuredProjects as project}
        <a href="/projects"
          class="group block rounded-2xl border border-stone-200 p-8 hover:border-stone-400 hover:shadow-lg transition-all bg-white">
          <p class="text-xs uppercase tracking-widest text-stone-400 mb-2">{project.description}</p>
          <h3 class="text-xl font-semibold text-stone-800 group-hover:text-stone-600 transition-colors">{project.title}</h3>
          <p class="mt-4 text-sm text-stone-400">View Project →</p>
        </a>
      {/each}
    </div>
  </section>

</div>