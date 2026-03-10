<script lang="ts">
  type Project = {
    title: string;
    category: string;
    description: string;
    tags: Array<string>;
    images: Array<string>;
  };

  const projects: Array<Project> = [
    {
      title: "Footnow",
      category: "UX/UI Design",
      description: "A mobile app designed to help users discover and navigate walking routes, focusing on accessibility and user experience.",
      tags: ["UX Research", "Mobile Design", "Figma", "Prototyping"],
      images: ["/p1-1.jpg", "/p1-2.jpg", "/p1-3.jpg", "/p1-4.jpg", "/p1-5.jpg", "/p1-6.jpg"],
    },
    {
      title: "TrackPack",
      category: "Product Design",
      description: "A smart luggage tracking system combining hardware and software design to solve travel anxiety and lost baggage problems.",
      tags: ["Product Design", "User Research", "Interaction Design"],
      images: ["/p2-1.jpg", "/p2-2.jpg", "/p2-3.jpg", "/p2-4.jpg", "/p2-5.jpg", "/p2-6.jpg"],
    },
    {
      title: "HappyHour",
      category: "Interaction Design",
      description: "A social app concept connecting people through shared interests in local events and happy hour experiences.",
      tags: ["Social Design", "App Design", "Figma"],
      images: ["/p3-1.jpg", "/p3-2.jpg", "/p3-3.jpg", "/p3-4.jpg", "/p3-5.jpg"],
    },
    {
      title: "Lanterns — Light & Reunion",
      category: "Digital Media",
      description: "An interactive digital experience exploring the cultural tradition of lantern festivals through immersive storytelling.",
      tags: ["Digital Media", "Interactive Design", "Storytelling"],
      images: ["/p4-1.jpg", "/p4-2.jpg", "/p4-3.jpg", "/p4-4.jpg", "/p4-5.jpg", "/p4-6.jpg"],
    },
  ];

  let activeProject: number = $state(0);
</script>

<div class="max-w-5xl mx-auto px-6 py-24">

  <p class="text-sm uppercase tracking-widest text-stone-400 mb-2">Work</p>
  <h1 class="text-4xl font-bold text-stone-800 mb-4">Selected Projects</h1>
  <p class="text-stone-500 mb-16 max-w-xl">A collection of UX/UI, product, and interaction design projects.</p>

  <div class="flex gap-4 mb-10 flex-wrap">
    {#each projects as project, index}
      <button
        onclick={() => activeProject = index}
        class="px-5 py-2 rounded-full text-sm font-medium border transition-all
          {activeProject === index
            ? 'bg-stone-800 text-white border-stone-800'
            : 'bg-white text-stone-500 border-stone-200 hover:border-stone-400'}">
        {project.title}
      </button>
    {/each}
  </div>

  {#each projects as project, index}
    {#if activeProject === index}
      <div>
        <div class="mb-8">
          <p class="text-xs uppercase tracking-widest text-stone-400 mb-1">{project.category}</p>
          <h2 class="text-3xl font-bold text-stone-800 mb-3">{project.title}</h2>
          <p class="text-stone-500 max-w-2xl mb-4">{project.description}</p>
          <div class="flex flex-wrap gap-2">
            {#each project.tags as tag}
              <span class="text-xs bg-stone-100 text-stone-500 px-3 py-1 rounded-full">{tag}</span>
            {/each}
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6">
          {#each project.images as image}
            <img
              src={image}
              alt={project.title}
              class="w-full rounded-xl object-cover shadow-sm hover:shadow-md transition-shadow"
            />
          {/each}
        </div>
      </div>
    {/if}
  {/each}

</div>