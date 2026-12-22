<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hand-click.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
