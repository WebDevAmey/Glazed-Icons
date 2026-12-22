<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bubble-tea.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
