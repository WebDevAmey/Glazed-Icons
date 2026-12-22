<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/calendar-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
