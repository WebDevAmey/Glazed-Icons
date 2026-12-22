<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/brightness-up.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
