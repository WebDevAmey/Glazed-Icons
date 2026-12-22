<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/http-post.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
