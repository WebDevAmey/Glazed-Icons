<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bone.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
