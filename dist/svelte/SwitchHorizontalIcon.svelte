<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/switch-horizontal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
