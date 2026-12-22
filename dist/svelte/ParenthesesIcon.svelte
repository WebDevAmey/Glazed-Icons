<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/parentheses.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
