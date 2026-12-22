<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-puzzled.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
