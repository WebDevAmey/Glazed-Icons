<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/contactless.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
