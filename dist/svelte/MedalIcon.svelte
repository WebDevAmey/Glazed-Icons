<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/medal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
