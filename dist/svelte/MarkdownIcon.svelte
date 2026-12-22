<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/markdown.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
