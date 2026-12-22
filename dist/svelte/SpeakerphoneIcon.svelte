<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/speakerphone.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
