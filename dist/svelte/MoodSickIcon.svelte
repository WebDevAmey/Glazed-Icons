<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-sick.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
