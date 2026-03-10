<script lang="ts">
  type Education = {
    school: string;
    degree: string;
    period: string;
    details: Array<string>;
  };

  const educations: Array<Education> = [
    {
      school: "University of Chicago",
      degree: "M.A., Digital Studies — Digital Media & Extended Reality",
      period: "Sep 2025 – Present",
      details: [
        "Human-Computer Interaction, Digital Multi-Media, UX/UI, XR, Front-End Development",
        "Combining user-centered interaction design with emerging technologies",
      ],
    },
    {
      school: "UC San Diego",
      degree: "B.A., Interdisciplinary Computing & the Arts + Art History",
      period: "Sep 2021 – Jun 2025",
      details: [
        "GPA: 3.86/4.00, Provost Honors",
        "Captain of CFA Soccer Club · Vice President of EleFilm",
        "UI/UX Design, Computer Graphics, Game Design, Data Science, Cognitive Science",
      ],
    },
  ];
</script>

<div class="max-w-5xl mx-auto px-6 py-24">

  <div class="flex flex-col lg:flex-row gap-16 items-start mb-24">
    <div class="flex-1">
      <p class="text-sm uppercase tracking-widest text-stone-400 mb-4">About Me</p>
      <h1 class="text-4xl font-bold text-stone-800 mb-6">Designer who codes.<br/>Coder who designs.</h1>
      <p class="text-stone-500 leading-relaxed mb-4">
        I'm an interdisciplinary designer specializing in UX/UI, product, app, web, and interaction design across digital media and technology.
      </p>
      <p class="text-stone-500 leading-relaxed mb-4">
        Skilled in human-centered user research, problem-solving, and design principles — with hands-on experience applying innovative technology to challenge the status quo.
      </p>
      <p class="text-stone-500 leading-relaxed">
        Currently pursuing my M.A. at the University of Chicago, eager to apply my unique design taste in a team-based environment.
      </p>
    </div>
    <div class="flex-none flex flex-col gap-4">
      <img src="/photo2.jpeg" alt="Shangyi at Machu Picchu" class="w-64 h-80 object-cover rounded-2xl shadow-lg" />
      <img src="/photo3.jpeg" alt="Shangyi at Maker Studio" class="w-64 h-48 object-cover rounded-2xl shadow-lg" />
    </div>
  </div>

  <div>
    <p class="text-sm uppercase tracking-widest text-stone-400 mb-2">Education</p>
    <h2 class="text-3xl font-bold text-stone-800 mb-10">Academic Background</h2>
    <div class="flex flex-col gap-6">
      {#each educations as edu}
        <div class="rounded-2xl border border-stone-200 bg-white p-8">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
            <h3 class="text-lg font-semibold text-stone-800">{edu.school}</h3>
            <span class="text-sm text-stone-400">{edu.period}</span>
          </div>
          <p class="text-stone-500 text-sm mb-4">{edu.degree}</p>
          {#each edu.details as detail}
            <p class="text-stone-400 text-sm">· {detail}</p>
          {/each}
        </div>
      {/each}
    </div>
  </div>

</div>