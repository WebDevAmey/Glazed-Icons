<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-surprised.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
