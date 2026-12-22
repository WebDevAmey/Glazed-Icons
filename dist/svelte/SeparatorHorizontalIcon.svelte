<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/separator-horizontal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
