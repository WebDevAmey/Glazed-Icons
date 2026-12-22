<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/prompt.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
