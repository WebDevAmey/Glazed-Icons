<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/weave.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
