<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-kid.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
