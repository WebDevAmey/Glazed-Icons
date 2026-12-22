<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/stack-back.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
