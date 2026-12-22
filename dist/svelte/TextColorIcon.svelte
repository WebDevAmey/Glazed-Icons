<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/text-color.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
