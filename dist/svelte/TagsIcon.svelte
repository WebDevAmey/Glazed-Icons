<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tags.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
