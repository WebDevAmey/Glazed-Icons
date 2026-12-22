<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-shield.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
