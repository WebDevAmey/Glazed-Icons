<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-smile.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
