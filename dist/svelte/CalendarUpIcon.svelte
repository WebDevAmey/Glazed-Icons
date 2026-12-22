<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/calendar-up.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
