<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/brackets.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
