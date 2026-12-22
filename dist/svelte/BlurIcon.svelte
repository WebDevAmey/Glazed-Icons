<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/blur.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
