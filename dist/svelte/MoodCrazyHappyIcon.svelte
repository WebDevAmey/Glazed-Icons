<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-crazy-happy.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
