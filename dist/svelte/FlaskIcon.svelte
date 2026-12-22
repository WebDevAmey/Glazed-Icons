<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/flask.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
