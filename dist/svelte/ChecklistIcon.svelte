<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/checklist.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
