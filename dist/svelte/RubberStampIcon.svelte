<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rubber-stamp.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
