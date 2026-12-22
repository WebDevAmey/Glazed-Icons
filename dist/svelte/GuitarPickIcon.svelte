<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/guitar-pick.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
