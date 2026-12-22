<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/help-circle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
