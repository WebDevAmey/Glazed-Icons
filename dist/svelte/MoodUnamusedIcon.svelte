<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-unamused.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
