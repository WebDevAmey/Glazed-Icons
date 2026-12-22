<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/align-justified.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
