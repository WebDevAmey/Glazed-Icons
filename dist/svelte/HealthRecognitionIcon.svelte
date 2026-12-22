<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/health-recognition.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
