<?php get_header(); ?>

<!--============ animation =======================-->
<?php get_template_part('includes/animationstart'); ?>

<!--============ navigation ================-->
<?php get_template_part('includes/navigation'); ?>

<div class="previews-container">

    <h1 class="articles">
        tag: "<?php single_tag_title(); ?>"
    </h1>

    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>

            <div class="post-card">
                <?php if (has_post_thumbnail()) : ?>
                    <img src="<?php the_post_thumbnail_url(); ?>" alt="thumbnail">
                <?php endif; ?>

                <h2><?php the_title(); ?></h2>
                <p><?php the_excerpt(); ?></p>
                <a href="<?php the_permalink(); ?>">Read more</a>
            </div>

    <?php endwhile;
    endif; ?>

</div>

<?php get_footer(); ?>