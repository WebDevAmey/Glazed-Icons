<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-heart.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
