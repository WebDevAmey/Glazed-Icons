<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tie.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
