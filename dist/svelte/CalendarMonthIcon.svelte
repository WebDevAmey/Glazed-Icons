<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/calendar-month.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
