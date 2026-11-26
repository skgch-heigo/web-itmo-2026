<#import "commons.ftlh" as c>

<@c.page>
<#if targetPost??>
    <@c.post post=targetPost/>
    <#list targetPost.comments as cm>
        <article>
            <div class="title">Comment #${cm.id}</div>
            <div class="information">By ${cm.user.login}, ${cm.creationTime}</div>
            <div class="body">${cm.text}</div>
        </article>
    </#list>
    <#if user??>
    <div class="form">
        <div class="header">Write New Comment</div>
        <div class="body">
            <form method="post" action="">
                <input type="hidden" name="action" value="post/${targetPost.id}"/>

                <div class="field">
                    <div class="name">
                        <label for="text">Text</label>
                    </div>
                    <div class="value">
                        <textarea id="text" name="text">${comment.text!}</textarea>
                    </div>
                    <@c.error "comment.text"/>
                </div>
                <div class="button-field">
                    <input type="submit" value="Write">
                </div>
            </form>
        </div>
    </div>
    </#if>
<#else>
No such post
</#if>
</@c.page>
