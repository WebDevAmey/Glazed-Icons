<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/solar-panel.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
