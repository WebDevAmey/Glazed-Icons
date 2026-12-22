<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sign-out.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
