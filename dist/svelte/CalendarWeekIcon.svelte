<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/calendar-week.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
