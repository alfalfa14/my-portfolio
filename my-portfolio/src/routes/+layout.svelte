<script lang="ts">
  import './layout.css';
  let { children } = $props();

  const navLinks: Array<{ label: string; href: string }> = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Experience", href: "/experience" },
    { label: "Projects", href: "/projects" },
  ];
</script>

<div class="min-h-screen bg-linear-to-br from-purple-50 to-violet-100 text-stone-800">
  <nav class="fixed top-0 left-0 right-0 z-50 bg-violet-600 border-b border-violet-700">
    <div class="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="/" class="text-lg font-semibold tracking-tight text-white">Shangyi Zhou</a>
      <div class="flex gap-8">
        {#each navLinks as link}
          <a href={link.href} class="text-sm text-violet-200 hover:text-white transition-colors">
            {link.label}
          </a>
        {/each}
      </div>
    </div>
  </nav>

  <main class="pt-16">
    {@render children()}
  </main>

  <footer class="mt-24 border-t border-stone-200 py-8 text-center text-sm text-stone-400">
    © 2026 Shangyi Zhou · UX/UI Designer & Developer
  </footer>
</div>
