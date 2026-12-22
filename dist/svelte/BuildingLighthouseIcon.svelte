<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/building-lighthouse.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
