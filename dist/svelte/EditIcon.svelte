<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/edit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
